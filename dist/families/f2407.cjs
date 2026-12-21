const {createElement}=require("react");
const {LinearDevicesWebcam}=require("../icons/LinearDevicesWebcam.cjs");
const styles={linear:LinearDevicesWebcam};
function Webcam({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Webcam=Webcam;
