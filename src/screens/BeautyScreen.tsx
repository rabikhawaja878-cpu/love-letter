import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../App';
import GradientBackground from '../components/GradientBackground';
import BeautyPhotoCard from '../components/BeautyPhotoCard';
import HeartBurst from '../components/HeartBurst';
import { beautyLeft, beautyRight } from '../generated/media';
import { config } from '../config';
import { theme } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Beauty'>;
const SPARKLE_POSITIONS = [{x:-70,y:-30},{x:70,y:-40},{x:-90,y:20},{x:95,y:10},{x:-40,y:55},{x:45,y:60},{x:0,y:-65},{x:10,y:70}];

function Sparkle({delay}:{delay:number}) {
  const s=useSharedValue(0);
  useEffect(()=>{s.value=withDelay(delay,withRepeat(withSequence(withTiming(1,{duration:420,easing:Easing.out(Easing.quad)}),withTiming(0.15,{duration:420,easing:Easing.in(Easing.quad)})),-1));},[]);
  const style=useAnimatedStyle(()=>({opacity:Math.max(0.15,s.value),transform:[{scale:0.4+s.value*0.8}]}));
  return <Animated.View style={[styles.sparkle,style]}><Svg width={16} height={16} viewBox="0 0 16 16"><Circle cx={8} cy={8} r={3} fill="#FFD166"/><Circle cx={8} cy={8} r={1.2} fill="#FFFFFF"/></Svg></Animated.View>;
}

export default function BeautyScreen({navigation}:Props) {
  const {width}=useWindowDimensions();
  const cardW=Math.min((width-40-16)/2,220);
  const [tapped,setTapped]=useState(false);
  const [bursting,setBursting]=useState(false);
  const timers=useRef<ReturnType<typeof setTimeout>[]>([]);
  const leftShakeX=useSharedValue(0),leftShakeRot=useSharedValue(0),leftImgScale=useSharedValue(1);
  const rightShakeX=useSharedValue(0),rightShakeRot=useSharedValue(0),rightImgScale=useSharedValue(1);
  const msgScale=useSharedValue(0),msgPulse=useSharedValue(1),btnOpacity=useSharedValue(0);
  const clearTimers=()=>{timers.current.forEach(clearTimeout);timers.current=[];};
  useEffect(()=>clearTimers,[]);
  const shakeCard=(which:'left'|'right')=>{
    const sx=which==='left'?leftShakeX:rightShakeX,sr=which==='left'?leftShakeRot:rightShakeRot,sc=which==='left'?leftImgScale:rightImgScale;
    sx.value=0;sr.value=0;sc.value=1;
    sx.value=withSequence(withTiming(-12,{duration:80}),withTiming(12,{duration:80}),withTiming(-12,{duration:80}),withTiming(12,{duration:80}),withTiming(-12,{duration:80}),withTiming(12,{duration:80}),withTiming(0,{duration:80}));
    sr.value=withSequence(withTiming(-5,{duration:80}),withTiming(5,{duration:80}),withTiming(-5,{duration:80}),withTiming(5,{duration:80}),withTiming(-5,{duration:80}),withTiming(5,{duration:80}),withTiming(0,{duration:80}));
    sc.value=withSequence(withTiming(1.06,{duration:160}),withTiming(1,{duration:160}));
  };
  const onTap=(which:'left'|'right')=>{
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);shakeCard(which);
    if(!tapped){setTapped(true);setBursting(true);msgScale.value=withDelay(500,withSpring(1,{damping:8,stiffness:120}));
      msgPulse.value=withDelay(900,withRepeat(withSequence(withTiming(1.06,{duration:600,easing:Easing.inOut(Easing.sin)}),withTiming(1,{duration:600,easing:Easing.inOut(Easing.sin)})),-1));
      btnOpacity.value=withDelay(900,withTiming(1,{duration:400}));
      if(config.beauty.autoAdvanceMs>0)timers.current.push(setTimeout(()=>navigation.navigate('DoYouLoveMe'),config.beauty.autoAdvanceMs));
    }
  };
  const msgStyle=useAnimatedStyle(()=>({transform:[{scale:msgScale.value*msgPulse.value}],opacity:msgScale.value>0?1:0}));
  const btnStyle=useAnimatedStyle(()=>({opacity:btnOpacity.value}));
  return <GradientBackground><View style={styles.container}>
    <Text style={styles.title}>{config.beauty.title}</Text><Text style={styles.hint}>{config.beauty.hint}</Text>
    <View style={styles.cardsRow}>
      <Pressable onPress={()=>onTap('left')}><BeautyPhotoCard source={beautyLeft} side="left" width={cardW} state={tapped?'selected':'idle'} shakeX={leftShakeX} shakeRot={leftShakeRot} imageScale={leftImgScale}/></Pressable>
      <View style={{width:16}}/>
      <Pressable onPress={()=>onTap('right')}><BeautyPhotoCard source={beautyRight} side="right" width={cardW} state={tapped?'dimmed':'idle'} shakeX={rightShakeX} shakeRot={rightShakeRot} imageScale={rightImgScale}/></Pressable>
    </View>
    <View style={styles.messageArea}><Animated.View style={[styles.messagePill,msgStyle]}>
      {SPARKLE_POSITIONS.map((p,i)=><View key={i} style={{position:'absolute',left:'50%',top:'50%'}}><View style={{transform:[{translateX:p.x},{translateY:p.y}]}}><Sparkle delay={i*130}/></View></View>)}
      <Text style={styles.messageText}>{config.beauty.message}</Text>
    </Animated.View></View>
    <Animated.View style={btnStyle}><Pressable style={({pressed})=>[styles.continueButton,pressed&&{transform:[{scale:0.95}]}]} onPress={()=>navigation.navigate('DoYouLoveMe')}><Text style={styles.continueText}>{config.beauty.continueLabel}</Text></Pressable></Animated.View>
    <HeartBurst visible={bursting} onDone={()=>setBursting(false)}/>
  </View></GradientBackground>;
}
const styles=StyleSheet.create({
 container:{flex:1,alignItems:'center',paddingTop:20},
 title:{fontFamily:theme.fonts.title,fontSize:32,color:theme.colors.deepRose,textAlign:'center'},
 hint:{marginTop:8,fontFamily:theme.fonts.letter,fontSize:20,color:theme.colors.softRose},
 cardsRow:{flexDirection:'row',marginTop:40},
 messageArea:{height:110,alignItems:'center',justifyContent:'center',marginTop:10},
 messagePill:{backgroundColor:'rgba(255,193,204,0.55)',borderRadius:30,paddingHorizontal:28,paddingVertical:14,borderWidth:1,borderColor:'rgba(255,255,255,0.8)',shadowColor:theme.colors.shadow,shadowOffset:{width:0,height:6},shadowOpacity:0.25,shadowRadius:12,elevation:8},
 messageText:{fontFamily:theme.fonts.title,fontSize:24,color:theme.colors.deepRose,textAlign:'center'},
 sparkle:{position:'absolute'},
 continueButton:{marginTop:6,backgroundColor:theme.colors.deepRose,paddingHorizontal:44,paddingVertical:14,borderRadius:theme.radius.button,shadowColor:theme.colors.shadow,shadowOffset:{width:0,height:5},shadowOpacity:0.28,shadowRadius:10,elevation:7},
 continueText:{fontFamily:theme.fonts.letterBold,fontSize:22,color:'#FFFFFF'}
});
