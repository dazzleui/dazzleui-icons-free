import {createElement} from "react";
import {LinearBusinessPresentationScreen} from "../icons/LinearBusinessPresentationScreen.js";
const styles={linear:LinearBusinessPresentationScreen};
function PresentationScreen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PresentationScreen};
