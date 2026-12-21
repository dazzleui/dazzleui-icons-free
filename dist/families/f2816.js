import {createElement} from "react";
import {LinearHalloweenFlaskRoundBlank} from "../icons/LinearHalloweenFlaskRoundBlank.js";
const styles={linear:LinearHalloweenFlaskRoundBlank};
function FlaskRoundBlank({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FlaskRoundBlank};
