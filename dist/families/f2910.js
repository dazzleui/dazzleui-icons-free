import {createElement} from "react";
import {LinearMapsLifeRing} from "../icons/LinearMapsLifeRing.js";
const styles={linear:LinearMapsLifeRing};
function LifeRing({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {LifeRing};
