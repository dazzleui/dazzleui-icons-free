import {createElement} from "react";
import {LinearMapsCircleLocationArrow} from "../icons/LinearMapsCircleLocationArrow.js";
const styles={linear:LinearMapsCircleLocationArrow};
function CircleLocationArrow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleLocationArrow};
