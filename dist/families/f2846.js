import {createElement} from "react";
import {LinearHalloweenToiletPaperDots} from "../icons/LinearHalloweenToiletPaperDots.js";
const styles={linear:LinearHalloweenToiletPaperDots};
function ToiletPaperDots({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ToiletPaperDots};
