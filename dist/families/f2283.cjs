const {createElement}=require("react");
const {LinearCommunicationPhoneXmark}=require("../icons/LinearCommunicationPhoneXmark.cjs");
const styles={linear:LinearCommunicationPhoneXmark};
function PhoneXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PhoneXmark=PhoneXmark;
