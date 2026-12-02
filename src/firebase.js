/* Kidzy cloud: تسجيل الدخول بجوجل + مزامنة الحالة مع Firestore */
import {useState,useEffect} from 'react';
import {initializeApp} from 'firebase/app';
import {getAuth,GoogleAuthProvider,signInWithPopup,signInWithRedirect,onAuthStateChanged,signOut} from 'firebase/auth';
import {getFirestore,doc,getDoc,setDoc} from 'firebase/firestore';
import {replaceAll,sync,getState} from './store.js';

const cfg={apiKey:"AIzaSyC7m4XfX7xptKIDk-pMZAbBg6C_DFoMzcQ",authDomain:"kidzy-app-42e53.firebaseapp.com",projectId:"kidzy-app-42e53",storageBucket:"kidzy-app-42e53.firebasestorage.app",messagingSenderId:"1043598266114",appId:"1:1043598266114:web:71b3dd0cd0f78d4c9a7c1b"};
const app=initializeApp(cfg);
const auth=getAuth(app);
const db=getFirestore(app);
let uid=null,timer=null,applying=false;

export async function loginGoogle(){
  const p=new GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
  try{await signInWithPopup(auth,p);}
  catch(e){try{await signInWithRedirect(auth,p);}catch(err){throw err;}}
}
export const logout=()=>signOut(auth);

sync.push=(state)=>{
  if(!uid||applying)return;
  clearTimeout(timer);
  timer=setTimeout(()=>{setDoc(doc(db,'users',uid),{state,updatedAt:state.updatedAt||Date.now()}).catch(()=>{});},1500);
};

async function pullOrPush(){
  if(!uid)return;
  try{
    const snap=await getDoc(doc(db,'users',uid));
    const local=getState();
    if(snap.exists()){
      const remote=snap.data().state;
      if(remote&&(remote.updatedAt||0)>(local.updatedAt||0)){applying=true;replaceAll(remote);applying=false;}
      else sync.push(local);
    }else sync.push(local);
  }catch{}
}

const subs=new Set();let current=undefined;
onAuthStateChanged(auth,u=>{
  uid=u?u.uid:null;
  current=u?{name:u.displayName,email:u.email,photo:u.photoURL}:null;
  subs.forEach(f=>f(current));
  if(uid)pullOrPush();
});
export function useUser(){
  const [u,setU]=useState(current);
  useEffect(()=>{const f=x=>setU(x);subs.add(f);f(current);return()=>subs.delete(f);},[]);
  return u;
}
