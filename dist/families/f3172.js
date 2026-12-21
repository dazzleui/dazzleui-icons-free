import {createElement} from "react";
import {LinearShapesCircleHeart} from "../icons/LinearShapesCircleHeart.js";
const styles={linear:LinearShapesCircleHeart};
function CircleHeart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleHeart};
