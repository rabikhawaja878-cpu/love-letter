import React from 'react';
import {Image,StyleSheet,Text,useWindowDimensions} from 'react-native';
import Animated,{useAnimatedStyle} from 'react-native-reanimated';
import Svg,{Circle,Ellipse,Path,Rect} from 'react-native-svg';
import {theme} from '../theme';
interface Props{source:number|null;side:'left'|'right';width:number;state:'idle'|'selected'|'dimmed';shakeX:{value:number};shakeRot:{value:number};imageScale:{value:number}}
function GirlAvatar({variant}:{variant:'left'|'right'}){
 const hair=variant==='left'?'#6B4226':'#2F2A33',dress=variant==='left'?'#E86A7E':'#7A6FF0';
 return <Svg width="100%" height="100%" viewBox="0 0 100 133" preserveAspectRatio="xMidYMid slice">
 <Path d="M0 0 H100 V133 H0 Z" fill={variant==='left'?'#FFE9DF':'#E4ECFF'}/>
 <Path d="M28 133 C28 96 38 88 50 88 C62 88 72 96 72 133Z" fill={dress}/>
 <Rect x={45} y={76} width={10} height={16} fill="#FFD98E"/><Circle cx={50} cy={58} r={24} fill="#FFD98E"/>
 {variant==='left'?<><Path d="M26 58 C24 30 40 22 50 22 C60 22 76 30 74 58 C74 44 66 36 50 36 C34 36 26 44 26 58Z" fill={hair}/><Path d="M26 58 C20 76 22 92 30 100 C26 84 28 70 32 62Z" fill={hair}/><Path d="M74 58 C80 76 78 92 70 100 C74 84 72 70 68 62Z" fill={hair}/></>:<><Path d="M24 60 C22 26 42 18 50 18 C58 18 78 26 76 60 C76 40 66 32 50 32 C34 32 24 40 24 60Z" fill={hair}/><Path d="M24 60 C16 84 20 106 30 116 C24 96 26 76 32 64Z" fill={hair}/><Path d="M76 60 C84 84 80 106 70 116 C76 96 74 76 68 64Z" fill={hair}/></>}
 <Circle cx={42} cy={58} r={3} fill="#3A2A1A"/><Circle cx={58} cy={58} r={3} fill="#3A2A1A"/><Path d="M43 68 Q50 74 57 68" stroke="#B3574A" strokeWidth={2.4} strokeLinecap="round" fill="none"/>
 <Ellipse cx={35} cy={64} rx={4} ry={2.6} fill="#FF9E9E" opacity={0.85}/><Ellipse cx={65} cy={64} rx={4} ry={2.6} fill="#FF9E9E" opacity={0.85}/></Svg>;
}
export default function BeautyPhotoCard({source,side,width,state,shakeX,shakeRot,imageScale}:Props){
 const {height}=useWindowDimensions(),cardH=Math.min(width*4/3,height*0.42);
 const cardStyle=useAnimatedStyle(()=>({transform:[{translateX:shakeX.value},{rotate:`${shakeRot.value}deg`}],opacity:state==='dimmed'?0.55:1}));
 const imageStyle=useAnimatedStyle(()=>({transform:[{scale:imageScale.value}]}));
 const glowStyle=state==='selected'?{borderColor:theme.colors.softRose,borderWidth:3}:{borderColor:'#FFFFFF',borderWidth:8};
 return <Animated.View style={[styles.card,{width,height:cardH},glowStyle,cardStyle]}><Animated.View style={[styles.imageWrap,imageStyle]}>{source!==null?<Image source={source} style={styles.image} resizeMode="cover"/>:<GirlAvatar variant={side}/>}</Animated.View><Text style={styles.label}>{side==='left'?'LEFT':'RIGHT'}</Text></Animated.View>;
}
const styles=StyleSheet.create({card:{backgroundColor:'#FFFFFF',borderRadius:22,padding:8,alignItems:'center',shadowColor:theme.colors.shadow,shadowOffset:{width:0,height:8},shadowOpacity:0.25,shadowRadius:14,elevation:9},imageWrap:{width:'100%',flex:1,borderRadius:14,overflow:'hidden'},image:{width:'100%',height:'100%'},label:{marginTop:6,fontFamily:theme.fonts.letterBold,fontSize:15,color:theme.colors.softRose,letterSpacing:2}});
