const {createElement}=require("react");
const {LinearCommunicationMailXmark}=require("../icons/LinearCommunicationMailXmark.cjs");
const styles={linear:LinearCommunicationMailXmark};
function MailXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailXmark=MailXmark;
