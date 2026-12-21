const {createElement}=require("react");
const {LinearCommunicationInboxCheck}=require("../icons/LinearCommunicationInboxCheck.cjs");
const styles={linear:LinearCommunicationInboxCheck};
function InboxCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.InboxCheck=InboxCheck;
