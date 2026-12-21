import {createElement} from "react";
import {LinearHalloweenCat} from "../icons/LinearHalloweenCat.js";
const styles={linear:LinearHalloweenCat};
function Cat({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Cat};
