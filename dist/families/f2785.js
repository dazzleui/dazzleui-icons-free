import {createElement} from "react";
import {LinearFilmVideoSpeakerAlt1} from "../icons/LinearFilmVideoSpeakerAlt1.js";
const styles={linear:LinearFilmVideoSpeakerAlt1};
function SpeakerAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SpeakerAlt1};
