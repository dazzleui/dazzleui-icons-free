import {createElement} from "react";
import {LinearFilmVideoMp3Player} from "../icons/LinearFilmVideoMp3Player.js";
const styles={linear:LinearFilmVideoMp3Player};
function Mp3Player({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Mp3Player};
