const {createElement}=require("react");
const {LinearCommunicationMailNotification}=require("../icons/LinearCommunicationMailNotification.cjs");
const styles={linear:LinearCommunicationMailNotification};
function MailNotification({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailNotification=MailNotification;
