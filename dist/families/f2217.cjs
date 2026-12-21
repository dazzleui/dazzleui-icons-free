const {createElement}=require("react");
const {LinearCommunicationMessageCircleHeart}=require("../icons/LinearCommunicationMessageCircleHeart.cjs");
const styles={linear:LinearCommunicationMessageCircleHeart};
function MessageCircleHeart({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MessageCircleHeart=MessageCircleHeart;
