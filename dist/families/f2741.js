import {createElement} from "react";
import {LinearFilmVideoAudioDescriptionSlasg} from "../icons/LinearFilmVideoAudioDescriptionSlasg.js";
const styles={linear:LinearFilmVideoAudioDescriptionSlasg};
function AudioDescriptionSlasg({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AudioDescriptionSlasg};
