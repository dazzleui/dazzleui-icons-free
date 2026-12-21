const {createElement}=require("react");
const {LinearCommunicationMailOpen}=require("../icons/LinearCommunicationMailOpen.cjs");
const styles={linear:LinearCommunicationMailOpen};
function MailOpen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailOpen=MailOpen;
