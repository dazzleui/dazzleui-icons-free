import {createElement} from "react";
import {LinearFilmVideoVideoSlash} from "../icons/LinearFilmVideoVideoSlash.js";
const styles={linear:LinearFilmVideoVideoSlash};
function VideoSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {VideoSlash};
