const {createElement}=require("react");
const {LinearCommunicationMailArrowDown}=require("../icons/LinearCommunicationMailArrowDown.cjs");
const styles={linear:LinearCommunicationMailArrowDown};
function MailArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailArrowDown=MailArrowDown;
