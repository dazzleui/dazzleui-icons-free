import {createElement} from "react";
import {LinearPeopleFaceSmile} from "../icons/LinearPeopleFaceSmile.js";
const styles={linear:LinearPeopleFaceSmile};
function PeopleFaceSmile({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PeopleFaceSmile};
