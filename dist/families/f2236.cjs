const {createElement}=require("react");
const {LinearCommunicationMessageSquareBlock}=require("../icons/LinearCommunicationMessageSquareBlock.cjs");
const styles={linear:LinearCommunicationMessageSquareBlock};
function MessageSquareBlock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageSquareBlock=MessageSquareBlock;
