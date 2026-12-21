const {createElement}=require("react");
const {LinearCommunicationMessageSquareImage}=require("../icons/LinearCommunicationMessageSquareImage.cjs");
const styles={linear:LinearCommunicationMessageSquareImage};
function MessageSquareImage({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageSquareImage=MessageSquareImage;
