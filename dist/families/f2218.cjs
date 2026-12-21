const {createElement}=require("react");
const {LinearCommunicationMessageCircleImage}=require("../icons/LinearCommunicationMessageCircleImage.cjs");
const styles={linear:LinearCommunicationMessageCircleImage};
function MessageCircleImage({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleImage=MessageCircleImage;
