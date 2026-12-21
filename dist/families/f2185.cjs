const {createElement}=require("react");
const {LinearCommunicationMailLock}=require("../icons/LinearCommunicationMailLock.cjs");
const styles={linear:LinearCommunicationMailLock};
function MailLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailLock=MailLock;
