const {createElement}=require("react");
const {LinearCommunicationPhoneSlashAlt}=require("../icons/LinearCommunicationPhoneSlashAlt.cjs");
const styles={linear:LinearCommunicationPhoneSlashAlt};
function PhoneSlashAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneSlashAlt=PhoneSlashAlt;
