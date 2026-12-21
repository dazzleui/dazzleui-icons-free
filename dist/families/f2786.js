import {createElement} from "react";
import {LinearFilmVideoSpeakerAlt} from "../icons/LinearFilmVideoSpeakerAlt.js";
const styles={linear:LinearFilmVideoSpeakerAlt};
function SpeakerAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SpeakerAlt};
