const {createElement}=require("react");
const {LinearCommunicationMailOpenXmark}=require("../icons/LinearCommunicationMailOpenXmark.cjs");
const styles={linear:LinearCommunicationMailOpenXmark};
function MailOpenXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailOpenXmark=MailOpenXmark;
