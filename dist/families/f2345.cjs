const {createElement}=require("react");
const {LinearDevicesMicrophoneAlt1}=require("../icons/LinearDevicesMicrophoneAlt1.cjs");
const styles={linear:LinearDevicesMicrophoneAlt1};
function MicrophoneAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MicrophoneAlt1=MicrophoneAlt1;
