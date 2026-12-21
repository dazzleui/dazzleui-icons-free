import {createElement} from "react";
import {LinearFilmVideoCircleVideo} from "../icons/LinearFilmVideoCircleVideo.js";
const styles={linear:LinearFilmVideoCircleVideo};
function CircleVideo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleVideo};
