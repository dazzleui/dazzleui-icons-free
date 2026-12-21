import {createElement} from "react";
import {LinearHalloweenSparkles} from "../icons/LinearHalloweenSparkles.js";
const styles={linear:LinearHalloweenSparkles};
function Sparkles({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Sparkles};
