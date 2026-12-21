const {createElement}=require("react");
const {LinearCommunicationMailExclamation}=require("../icons/LinearCommunicationMailExclamation.cjs");
const styles={linear:LinearCommunicationMailExclamation};
function MailExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailExclamation=MailExclamation;
