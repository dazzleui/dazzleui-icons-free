const {createElement}=require("react");
const {LinearDevicesMicrophoneSlash}=require("../icons/LinearDevicesMicrophoneSlash.cjs");
const styles={linear:LinearDevicesMicrophoneSlash};
function MicrophoneSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MicrophoneSlash=MicrophoneSlash;
