import {createElement} from "react";
import {LinearSpinnersCompass} from "../icons/LinearSpinnersCompass.js";
const styles={linear:LinearSpinnersCompass};
function Compass({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Compass};
