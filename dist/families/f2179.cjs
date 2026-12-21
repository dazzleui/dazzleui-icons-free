const {createElement}=require("react");
const {LinearCommunicationMailBlock}=require("../icons/LinearCommunicationMailBlock.cjs");
const styles={linear:LinearCommunicationMailBlock};
function MailBlock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MailBlock=MailBlock;
