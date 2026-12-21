const {createElement}=require("react");
const {LinearCommunicationInboxHeart}=require("../icons/LinearCommunicationInboxHeart.cjs");
const styles={linear:LinearCommunicationInboxHeart};
function InboxHeart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.InboxHeart=InboxHeart;
