import React,{useEffect,useMemo} from 'react';
import {Dimensions} from 'react-native';
import Animated,{Easing,useAnimatedStyle,useSharedValue,withDelay,withRepeat,withTiming} from 'react-native-reanimated';
import RoseSvg from './RoseSvg';
const {width:SCREEN_W,height:SCREEN_H}=Dimensions.get('window');
const COLORS=['#FFFFFF','#FFC1CC','#FF8FA3','#F76C5E','#FFD9C0','#FF6B8A'];
interface RoseSpec{x:number;targetY:number;size:number;color:string;delay:number;duration:number;swayAmp:number;swayDur:number;rotAmp:number;rotDur:number}
function FallingRose({x,targetY,size,color,delay,duration,swayAmp,swayDur,rotAmp,rotDur}:RoseSpec){
 const fallY=useSharedValue(-140),swayX=useSharedValue(0),rot=useSharedValue(0);
 useEffect(()=>{fallY.value=withDelay(delay,withTiming(targetY,{duration,easing:Easing.out(Easing.quad)}));swayX.value=withDelay(delay,withRepeat(withTiming(swayAmp,{duration:swayDur,easing:Easing.inOut(Easing.sin)}),-1,true));rot.value=withDelay(delay,withRepeat(withTiming(rotAmp,{duration:rotDur,easing:Easing.inOut(Easing.sin)}),-1,true));},[]);
 const style=useAnimatedStyle(()=>({transform:[{translateX:x+swayX.value},{translateY:fallY.value},{rotate:`${rot.value}deg`}]}));
 return <Animated.View style={[{position:'absolute',top:0,left:0},style]}><RoseSvg size={size} color={color}/></Animated.View>;
}
export default function FallingRoses({count=50}:{count?:number}){
 const roses=useMemo<RoseSpec[]>(()=>Array.from({length:count},()=>{const size=26+Math.random()*46;return{x:Math.random()*Math.max(1,SCREEN_W-size),targetY:Math.random()*SCREEN_H*.82,size,color:COLORS[Math.floor(Math.random()*COLORS.length)],delay:Math.random()*1600,duration:1700+Math.random()*1900,swayAmp:10+Math.random()*26,swayDur:800+Math.random()*900,rotAmp:12+Math.random()*28,rotDur:700+Math.random()*1200};}),[count]);
 return <>{roses.map((r,i)=><FallingRose key={i}{...r}/>)}</>;
}