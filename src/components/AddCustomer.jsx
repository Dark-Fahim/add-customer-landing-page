import React from 'react';

const AddCustomer = () => {
    return (
        <div className='w-full border border-gray-400  rounded-lg container mx-auto'>
            <div className='py-4 px-6 border-b border-gray-400'>
                <h1 className='font-bold text-xl text-[#9009b9]'>নতুন ক্লায়েন্ট তৈরি করুন</h1>
            </div>
            <div className='py-8 px-6'>
                <form className='w-full space-y-10'>
                    <section>
                        <h2 className='text-xl font-semibold text-gray-700 mb-6'>ব্যক্তিগত তথ্য</h2>
                        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                            <div>
                                <label class="text-sm font-medium mb-1 block" for="name">ক্লায়েন্টের নাম<span class="text-red-500"> *</span></label>
                                <input class="flex h-9 rounded-md border border-gray-400  focus:outline-[#9009b9] border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors  md:text-sm w-full" id="name" placeholder="পূর্ণ নাম" required type="text" name="name" ></input>
                            </div>
                            <div>
                                <label class="text-sm font-medium mb-1 block" for="name">পিতার নাম<span class=""> (optional)</span></label>
                                <input class="flex h-9 rounded-md border border-gray-400  focus:outline-[#9009b9] border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors  md:text-sm w-full" id="" placeholder="পিতার নাম" required="" type="text" name="fatherName"></input>
                            </div>
                            <div>
                                <label class="text-sm font-medium mb-1 block" for="name">
                                    মাতার নাম<span class=""> (optional)</span></label>
                                <input class="flex h-9 rounded-md border border-gray-400  focus:outline-[#9009b9] border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors  md:text-sm w-full" id="" placeholder="মাতার নাম" required="" type="text" name="motherName"></input>
                            </div>
                            <div>
                                <label class="text-sm font-medium mb-1 block" for="name">
                                    জন্ম তারিখ <span class=""> (optional)</span></label>
                                <input class="flex h-9 rounded-md border border-gray-400  focus:outline-[#9009b9] border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors  md:text-sm w-full" id="" placeholder="" required="" type="date" name="dateOfBirth"></input>
                            </div>
                            <div>
                                <label class="text-sm font-medium mb-1 block" for="name">
                                    রেফারেন্স<span class=""> (optional)</span></label>
                                <input class="flex h-9 rounded-md border border-gray-400  focus:outline-[#9009b9] border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors  md:text-sm w-full" id="" placeholder="রেফারেন্স" required="" type="text" name="reference"></input>
                            </div>

                        </div>
                    </section>
                    <section>
                        <h2 className='text-xl font-semibold text-gray-700 mb-6'>দোকান বিবরণ
                        </h2>
                        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>

                            <div>
                                <label class="text-sm font-medium mb-1 block" for="name">
                                    দোকান নাম<span class=""> (optional)</span></label>
                                <input class="flex h-9 rounded-md border border-gray-400  focus:outline-[#9009b9] border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors  md:text-sm w-full" id="" placeholder="" required="" type="text" name=""></input>
                            </div>
                            <div>
                                <label class="text-sm font-medium mb-1 block" for="name">
                                    সর্বোচ্চ বকেয়া সীমা<span class=""> (optional)</span></label>
                                <input class="flex h-9 rounded-md border border-gray-400  focus:outline-[#9009b9] border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors  md:text-sm w-full" id="" placeholder="" required="" type="text" name=""></input>
                            </div>

                        </div>
                    </section>
                    <section>
                        <h2 className='text-xl font-semibold text-gray-700 mb-6'>যোগাযোগের তথ্য</h2>
                        <div className='md:grid space-y-3 grid-cols-1 md:grid-cols gap-6'>

                            <div>
                                <label class="text-sm font-medium mb-1 block" for="name">
                                    ই-মেইল<span class=""> (optional)</span></label>
                                <input class="flex h-9 rounded-md border border-gray-400  focus:outline-[#9009b9] border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors  md:text-sm w-full" id="" placeholder="" required="" type="text" name=""></input>
                            </div>
                            <div>
                                <label class="text-sm font-medium mb-1 block" for="name">
                                    ফোন নম্বর<span class="text-red-500"> *</span></label>
                                <input class="flex h-9 rounded-md border border-gray-400  focus:outline-[#9009b9] border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors  md:text-sm w-full" id="" placeholder="" required type="text" name=""></input>
                            </div>
                            <div>
                                <label class="text-sm font-medium mb-1 block" for="name">
                                    ঠিকানা<span class="text-red-500"> *</span></label>
                                <input class="flex h-9 rounded-md border border-gray-400  focus:outline-[#9009b9] border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors  md:text-sm w-full" id="" placeholder="" required  type="text" name=""></input>
                            </div>
                            <div>
                                <label class="text-sm font-medium mb-1 block" for="name">
                                    উপজেলা <span class="text-red-500"> *</span></label>
                                <input class="flex h-9 rounded-md border border-gray-400  focus:outline-[#9009b9] border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors  md:text-sm w-full" id="" placeholder="" required type="text" name=""></input>
                            </div>
                            <div>
                                <label class="text-sm font-medium mb-1 block" for="name">
                                    জিপ কোড<span class=""> (optional)</span></label>
                                <input class="flex h-9 rounded-md border border-gray-400  focus:outline-[#9009b9] border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors  md:text-sm w-full" id="" placeholder="" required="" type="text" name=""></input>
                            </div>
                            <div className='col-span-3'>
                                <label class="text-sm font-medium mb-1 block" for="name">
                                    রাস্তা / সড়ক <span class=""> (optional)</span></label>
                                <input class="flex h-9 rounded-md border border-gray-400   focus:outline-[#9009b9] border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors  md:text-sm w-full" id="" placeholder="" required="" type="text" name=""></input>
                            </div>

                        </div>
                    </section>
                    <section>
                        <h2 className='text-xl font-semibold text-gray-700 mb-6'>অন্যান্য বিবরণ</h2>
                        <label className="label">
                            <input type="checkbox" className="toggle checked:text-white checked:bg-[#9009b9]" />
                            সক্রিয়
                        </label>
                    </section>
                    <button className="btn bg-[#9009b9] text-white w-full">ক্লায়েন্ট সংরক্ষণ করুন</button>

                </form>

            </div>
        </div>
    );
};

export default AddCustomer;