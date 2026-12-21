const {createElement}=require("react");
const {LinearDevicesMicrophone}=require("../icons/LinearDevicesMicrophone.cjs");
const styles={linear:LinearDevicesMicrophone};
function Microphone({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Microphone=Microphone;
