import {createElement} from "react";
import {LinearFilmVideoAudioDescription} from "../icons/LinearFilmVideoAudioDescription.js";
const styles={linear:LinearFilmVideoAudioDescription};
function AudioDescription({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AudioDescription};
