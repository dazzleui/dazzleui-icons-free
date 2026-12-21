import {createElement} from "react";
import {LinearHalloweenFlaskRoundPotion} from "../icons/LinearHalloweenFlaskRoundPotion.js";
const styles={linear:LinearHalloweenFlaskRoundPotion};
function FlaskRoundPotion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FlaskRoundPotion};
