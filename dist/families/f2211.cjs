const {createElement}=require("react");
const {LinearCommunicationMessageCircleBlock}=require("../icons/LinearCommunicationMessageCircleBlock.cjs");
const styles={linear:LinearCommunicationMessageCircleBlock};
function MessageCircleBlock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleBlock=MessageCircleBlock;
