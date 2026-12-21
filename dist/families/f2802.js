import {createElement} from "react";
import {LinearHalloweenBroom} from "../icons/LinearHalloweenBroom.js";
const styles={linear:LinearHalloweenBroom};
function Broom({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Broom};
