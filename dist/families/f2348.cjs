const {createElement}=require("react");
const {LinearDevicesMicrophoneSlashAlt}=require("../icons/LinearDevicesMicrophoneSlashAlt.cjs");
const styles={linear:LinearDevicesMicrophoneSlashAlt};
function MicrophoneSlashAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MicrophoneSlashAlt=MicrophoneSlashAlt;
