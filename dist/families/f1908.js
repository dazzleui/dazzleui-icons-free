import {createElement} from "react";
import {LinearAutomotiveRocket} from "../icons/LinearAutomotiveRocket.js";
const styles={linear:LinearAutomotiveRocket};
function Rocket({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Rocket};
