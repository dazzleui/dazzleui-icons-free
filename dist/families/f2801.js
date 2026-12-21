import {createElement} from "react";
import {LinearHalloweenBookSparkles} from "../icons/LinearHalloweenBookSparkles.js";
const styles={linear:LinearHalloweenBookSparkles};
function BookSparkles({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BookSparkles};
