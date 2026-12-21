import {createElement} from "react";
import {LinearHalloweenWandSparkles} from "../icons/LinearHalloweenWandSparkles.js";
const styles={linear:LinearHalloweenWandSparkles};
function WandSparkles({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WandSparkles};
