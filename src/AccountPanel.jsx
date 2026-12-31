import React, {useEffect,useState} from 'react';
import {onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,sendPasswordResetEmail,sendEmailVerification,signOut,GoogleAuthProvider,signInWithPopup} from 'firebase/auth';
import {doc,getDoc,setDoc,serverTimestamp} from 'firebase/firestore';
import {auth,db,firebaseConfigured} from './firebase.js';

export default function AccountPanel({onSignedIn,onProfileSaved}){
  const [user,setUser]=useState(null),[loading,setLoading]=useState(firebaseConfigured),[mode,setMode]=useState('login');
  const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[name,setName]=useState('');
  const [busy,setBusy]=useState(false),[message,setMessage]=useState(''),[profileReady,setProfileReady]=useState(false);
  useEffect(()=>{
    if(!auth)return;
    let sequence=0;
    let mounted=true;
    const unsubscribe=onAuthStateChanged(auth,async current=>{
      const marker=++sequence;
      setUser(current);setLoading(false);setName('');setProfileReady(false);
      if(!current)return;
      onSignedIn?.();
      try{
        const snapshot=await getDoc(doc(db,'profiles',current.uid));
        if(mounted&&marker===sequence){setName(snapshot.exists()?snapshot.data().displayName||'':(current.displayName||'').slice(0,60));setProfileReady(true);}
      }catch{
        if(mounted&&marker===sequence)setMessage('Profile is unavailable. Check the Firestore configuration and security rules.');
      }
    });
    return ()=>{mounted=false;unsubscribe()};
  },[]);
  async function submit(event){
    event.preventDefault();if(!auth||busy)return;
    setBusy(true);setMessage('');
    try{
      if(mode==='reset'){await sendPasswordResetEmail(auth,email.trim());setMessage('If the address is registered, a reset email will arrive.');}
      else if(mode==='register'){
        const result=await createUserWithEmailAndPassword(auth,email.trim(),password);
        try{await sendEmailVerification(result.user);setMessage('Account created. Check your inbox to verify your email.');}
        catch{setMessage('Account created. Verification email could not be sent; try again from your profile.');}
      }else{await signInWithEmailAndPassword(auth,email.trim(),password);setMessage('Signed in.');}
      setPassword('');
    }catch{setMessage(mode==='reset'?'If the address is registered, a reset email will arrive.':'Could not complete the request. Check the details and try again.');}
    finally{setBusy(false)}
  }
  async function continueWithGoogle(){
    if(!auth||busy)return;
    setBusy(true);setMessage('');
    try{
      const provider=new GoogleAuthProvider();
      provider.setCustomParameters({prompt:'select_account'});
      await signInWithPopup(auth,provider);
      setPassword('');
      setMessage('Signed in with Google.');
    }catch(error){
      const messages={
        'auth/popup-closed-by-user':'Google sign-in was cancelled. Try again when ready.',
        'auth/popup-blocked':'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.',
        'auth/operation-not-allowed':'Google sign-in is not enabled for this Firebase project.',
        'auth/unauthorized-domain':'This website domain has not been authorized in Firebase.',
        'auth/account-exists-with-different-credential':'An account already exists using another sign-in method. Use that method to sign in.'
      };
      setMessage(messages[error?.code]||'Google sign-in could not be completed. Please try again.');
    }finally{setBusy(false)}
  }
  async function saveProfile(event){
    event.preventDefault();if(!user||!profileReady||busy)return;
    setBusy(true);setMessage('');
    try{await setDoc(doc(db,'profiles',user.uid),{displayName:name.trim(),updatedAt:serverTimestamp()});setMessage('Profile saved.');onProfileSaved?.();}
    catch{setMessage('Profile could not be saved.');}
    finally{setBusy(false)}
  }
  if(!firebaseConfigured)return <section className="panel"><h2>Account</h2><p>Firebase is not configured yet. You can still explore the non-cash local demo.</p></section>;
  if(loading)return <section className="panel"><p role="status">Checking your session…</p></section>;
  return <section className="panel account-panel">
    <h2>{user?'Your account':mode==='register'?'Create an account':mode==='reset'?'Reset password':'Sign in'}</h2>
    <p>Account information is separate from fictional activity points. No financial account is created.</p>
    {message&&<div className="notice" role="status">{message}</div>}
    {user?<><p>Signed in as <strong>{user.email}</strong></p>
      {!user.emailVerified&&<button className="account-link" disabled={busy} onClick={async()=>{setBusy(true);try{await sendEmailVerification(user);setMessage('Verification email sent.')}catch{setMessage('Could not send verification email. Try later.')}finally{setBusy(false)}}}>Send verification email</button>}
      <form onSubmit={saveProfile}><label className="field">Display name<input type="text" value={name} maxLength={60} onChange={e=>setName(e.target.value)} disabled={!profileReady}/></label><button disabled={!profileReady||busy}>Save profile</button></form>
      <button className="account-link" disabled={busy} onClick={async()=>{setBusy(true);try{await signOut(auth);setMessage('Signed out.')}catch{setMessage('Could not sign out.')}finally{setBusy(false)}}}>Sign out</button></>
      : <>{mode!=='reset'&&<><button type="button" className="google-login" disabled={busy} onClick={continueWithGoogle}><span aria-hidden="true" className="google-letter">G</span> Continue with Google</button><div className="account-divider"><span/>or use email<span/></div></>}<form onSubmit={submit}><label className="field">Email address<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label>
      {mode!=='reset'&&<label className="field">Password<input type="password" autoComplete={mode==='register'?'new-password':'current-password'} minLength={6} required value={password} onChange={e=>setPassword(e.target.value)}/></label>}
      <button disabled={busy}>{busy?'Please wait…':mode==='register'?'Create account':mode==='reset'?'Send reset link':'Sign in'}</button></form>
      <div className="account-actions">{[['login','Sign in'],['register','Create account'],['reset','Forgot password?']].filter(([m])=>m!==mode).map(([m,label])=><button className="account-link" key={m} onClick={()=>{setMode(m);setPassword('');setMessage('')}}>{label}</button>)}</div></>}
  </section>
}
