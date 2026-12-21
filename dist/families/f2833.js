import {createElement} from "react";
import {LinearHalloweenLollipop} from "../icons/LinearHalloweenLollipop.js";
const styles={linear:LinearHalloweenLollipop};
function Lollipop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Lollipop};
