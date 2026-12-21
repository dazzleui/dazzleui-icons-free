import {createElement} from "react";
import {LinearMapsSignsPost} from "../icons/LinearMapsSignsPost.js";
const styles={linear:LinearMapsSignsPost};
function MapsSignsPost({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MapsSignsPost};
