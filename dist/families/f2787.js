import {createElement} from "react";
import {LinearFilmVideoSpeaker} from "../icons/LinearFilmVideoSpeaker.js";
const styles={linear:LinearFilmVideoSpeaker};
function Speaker({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Speaker};
