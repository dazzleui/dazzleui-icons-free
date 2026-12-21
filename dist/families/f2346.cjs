const {createElement}=require("react");
const {LinearDevicesMicrophoneAlt}=require("../icons/LinearDevicesMicrophoneAlt.cjs");
const styles={linear:LinearDevicesMicrophoneAlt};
function MicrophoneAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MicrophoneAlt=MicrophoneAlt;
