import {createElement} from "react";
import {LinearFilmVideoMusicNote} from "../icons/LinearFilmVideoMusicNote.js";
const styles={linear:LinearFilmVideoMusicNote};
function MusicNote({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MusicNote};
