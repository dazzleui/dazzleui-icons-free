import {createElement} from "react";
import {LinearImagesHexagonImage} from "../icons/LinearImagesHexagonImage.js";
const styles={linear:LinearImagesHexagonImage};
function HexagonImage({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HexagonImage};
