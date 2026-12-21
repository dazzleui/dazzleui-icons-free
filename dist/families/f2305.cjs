const {createElement}=require("react");
const {LinearDevicesFlashlight}=require("../icons/LinearDevicesFlashlight.cjs");
const styles={linear:LinearDevicesFlashlight};
function Flashlight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Flashlight=Flashlight;
