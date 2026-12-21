import {createElement} from "react";
import {LinearShapesStarAlt1} from "../icons/LinearShapesStarAlt1.js";
const styles={linear:LinearShapesStarAlt1};
function StarAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {StarAlt1};
