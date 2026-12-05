import React,{useEffect} from 'react';
import {StyleSheet} from 'react-native';
import Animated,{Easing,useAnimatedStyle,useSharedValue,withDelay,withRepeat,withSequence,withSpring,withTiming} from 'react-native-reanimated';
import Svg,{Circle,Ellipse,Path} from 'react-native-svg';
import {config} from '../config';
import {theme} from '../theme';
interface Props{x:number;y:number}
export default function CartoonNoFace({x,y}:Props){
 const scale=useSharedValue(0),rot=useSharedValue(0),tx=useSharedValue(0),opacity=useSharedValue(1);
 useEffect(()=>{scale.value=0;rot.value=0;tx.value=0;opacity.value=1;scale.value=withSpring(1,{damping:9,stiffness:160});
 const wiggle=withRepeat(withSequence(withTiming(-18,{duration:110,easing:Easing.inOut(Easing.sin)}),withTiming(18,{duration:110,easing:Easing.inOut(Easing.sin)}),withTiming(-18,{duration:110}),withTiming(18,{duration:110}),withTiming(-18,{duration:110}),withTiming(18,{duration:110}),withTiming(-18,{duration:110}),withTiming(0,{duration:110})),1);
 rot.value=withDelay(150,wiggle);tx.value=withDelay(150,withRepeat(withSequence(withTiming(-6,{duration:110}),withTiming(6,{duration:110}),withTiming(-6,{duration:110}),withTiming(6,{duration:110}),withTiming(-6,{duration:110}),withTiming(6,{duration:110}),withTiming(-6,{duration:110}),withTiming(0,{duration:110})),1));opacity.value=withDelay(1050,withTiming(0,{duration:250}));},[x,y]);
 const style=useAnimatedStyle(()=>({opacity:opacity.value,transform:[{translateX:x+tx.value},{translateY:y},{rotate:`${rot.value}deg`},{scale:scale.value}]}));
 return <Animated.View style={[styles.wrap,style]} pointerEvents="none"><Svg width={110} height={120} viewBox="0 0 110 120">
 <Path d="M20 6 L92 6 Q100 6 100 14 L100 42 Q100 50 92 50 L46 50 L32 62 L36 50 L20 50 Q12 50 12 42 L12 14 Q12 6 20 6 Z" fill="#FFFFFF" stroke={theme.colors.rose} strokeWidth={2}/>
 <Circle cx={55} cy={86} r={26} fill="#FFD98E"/><Path d="M38 74 L50 79 M72 74 L60 79" stroke="#5A3A1A" strokeWidth={3.5} strokeLinecap="round"/>
 <Circle cx={45} cy={86} r={4.5} fill="#3A2A1A"/><Circle cx={65} cy={86} r={4.5} fill="#3A2A1A"/>
 <Ellipse cx={38} cy={95} rx={5} ry={3.5} fill="#FF9E9E"/><Ellipse cx={72} cy={95} rx={5} ry={3.5} fill="#FF9E9E"/>
 <Path d="M47 99 Q55 94 63 99" stroke="#5A3A1A" strokeWidth={3} strokeLinecap="round" fill="none"/>
 <Path d="M82 66 C84 71 86 73 86 76 A4 4 0 1 1 78 76 C78 73 80 71 82 66Z" fill="#8ECAE6"/></Svg>
 <Animated.Text style={styles.bubbleText}>{config.loveQuestion.cartoonText}</Animated.Text></Animated.View>;
}
const styles=StyleSheet.create({wrap:{position:'absolute',top:0,left:0,width:110,alignItems:'center'},bubbleText:{position:'absolute',top:14,fontFamily:theme.fonts.letterBold,fontSize:22,color:theme.colors.deepRose}});
