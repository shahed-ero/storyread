let count = 1;
const min = 1;
const max = 3;

function updateCounter() {
document.getElementById('count').textContent = count;
document.getElementById('horror').textContent = count === 1 ? "On a stormy night, Sarah heard a faint whisper coming from her closet. She tried to ignore it, but the voice grew louder, calling her name. Trembling, she opened the door, only to find darkness. Suddenly, cold hands grabbed her ankles from beneath the clothes. She screamed, but no sound came out. The last thing she saw was a pair of glowing eyes staring back at her, as the closet door slowly closed on its own." : '';
document.getElementById('roman').textContent = count === 2 ? "Under the cherry blossoms, Emma and Liam met every spring. One evening, as petals drifted around them, Liam took Emma's hand and confessed his love. She smiled, her heart racing, and whispered, 'I love you too.' From that moment, their lives blossomed together, season after season." : '';
document.getElementById('action').textContent = count === 3 ? "The city was silent as Alex raced across the rooftops, chased by masked pursuers. With a daring leap, he grabbed a dangling cable and swung to the next building. Explosions lit up the night behind him, but Alex never looked back—he had a mission to finish, and nothing would stop him." : '';
}

function increment() {
if (count < max) {
count++;
updateCounter();
}
}

function decrement() {
if (count > min) {
count--;
updateCounter();
}
}